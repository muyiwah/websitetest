<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $name = htmlspecialchars(trim($_POST['name']));
    $email = htmlspecialchars(trim($_POST['email']));
    $phone = htmlspecialchars(trim($_POST['phone']));
    $subject = htmlspecialchars(trim($_POST['subject']));
    $message = htmlspecialchars(trim($_POST['message']));
    
    // Validate required fields
    if (empty($name) || empty($email) || empty($phone) || empty($subject) || empty($message)) {
        header("Location: contact.html?status=error");
        exit;
    }
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        header("Location: contact.html?status=error");
        exit;
    }
    
    // Email configuration
    $to = "admissions@lovespringnursery.co.uk";
    $email_subject = "New Message From Website: " . $subject;
    
    // Email headers
    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    // Email body
    $email_body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #000080; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .field { margin-bottom: 15px; }
            .field-label { font-weight: bold; color: #000080; }
            .footer { background: #f0f0f0; padding: 15px; text-align: center; font-size: 12px; color: #666; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>LoveSpring Nursery School - Contact Form Submission</h2>
            </div>
            <div class='content'>
                <div class='field'>
                    <span class='field-label'>Name:</span> " . $name . "
                </div>
                <div class='field'>
                    <span class='field-label'>Email:</span> " . $email . "
                </div>
                <div class='field'>
                    <span class='field-label'>Phone:</span> " . $phone . "
                </div>
                <div class='field'>
                    <span class='field-label'>Subject:</span> " . $subject . "
                </div>
                <div class='field'>
                    <span class='field-label'>Message:</span><br>
                    " . nl2br($message) . "
                </div>
            </div>
            <div class='footer'>
                <p>This email was sent from the contact form on LoveSpring Nursery School website.</p>
                <p>Received on: " . date('Y-m-d H:i:s') . "</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Send email
    if (mail($to, $email_subject, $email_body, $headers)) {
        // Success - redirect with success status
        header("Location: contact.html?status=success");
        exit;
    } else {
        // Error - redirect with error status
        header("Location: contact.html?status=error");
        exit;
    }
} else {
    // If not POST request, redirect to contact page
    header("Location: contact.html");
    exit;
}
?>