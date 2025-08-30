import axios from "axios";

export const sendSMS = async (req, res) => {
  const {
    source_addr,
    message,
    encoding,
    recipients, // Array of recipients
  } = req.body;

  if (!Array.isArray(recipients) || recipients.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Recipients are required",
    });
  }

  const updatedRecipients = recipients.map((recipient) => {
    if (!recipient.dest_addr) {
      throw new Error("Recipient phone number (dest_addr) is missing");
    }

    // Format the phone number if it starts with "0"
    const formattedDestAddr = recipient.dest_addr.startsWith("0")
      ? "255" + recipient.dest_addr.slice(1) // Replace leading "0" with "255"
      : recipient.dest_addr;

    return {
      ...recipient,
      dest_addr: formattedDestAddr,
    };
  });

  const apiURL = "https://apisms.beem.africa/v1/send";
  const api_key = process.env.BEEM_AFRICA_API_KEY_SMS;
  const secret_key = process.env.BEEM_AFRICA_SECRET_KEY_SMS;

  const payload = {
    source_addr,
    message,
    encoding,
    recipients: updatedRecipients,
  };

  try {
    const { data } = await axios.post(apiURL, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(
          `${api_key}:${secret_key}`
        ).toString("base64")}`,
      },
    });

    if (data.code === 100) {
      return res.status(200).json({
        success: true,
        message: "SMS Sent successfully",
        data: data,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "SMS failed to send",
        error: data.message || "Unknown error",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to send SMS",
      error: error.response ? error.response.data : error.message,
    });
  }
};
