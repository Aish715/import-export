<?php
// Set the recipient email address
$to = "ajitnigam7@gmail.com"; // 🔁 Replace this with your actual email

// Get POST data and sanitize
$name = htmlspecialchars(trim($_POST["name"] ?? ''));
$email = filter_var(trim($_POST["email"] ?? ''), FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars(trim($_POST["phone"] ?? ''));
$message = htmlspecialchars(trim($_POST["message"] ?? ''));

// Validate inputs
if (!$name || !$email || !$message) {
    http_response_code(400);
    echo "Please complete the form and try again.";
    exit;
}

// Compose the email
$subject = "New Contact Form Message from $name";
$body = "You have received a new message from your website contact form.\n\n";
$body .= "Name: $name\n";
$body .= "Email: $email\n";
$body .= "Phone: $phone\n\n";
$body .= "Message:\n$message\n";

// Email headers
$headers = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";

// Send the email
if (mail($to, $subject, $body, $headers)) {
    echo "Message sent successfully!";
} else {
    http_response_code(500);
    echo "Oops! Something went wrong and we couldn't send your message.";
}
?>
