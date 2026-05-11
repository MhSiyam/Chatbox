
<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "chatdb";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

function saveMessage($text, $sender, $receiver) {
  global $conn;
  $sql = "INSERT INTO chat_messages (text, sender, receiver) VALUES ('$text', '$sender', '$receiver')";
  if ($conn->query($sql) === TRUE) {
    return true;
  } else {
    return false;
  }
}

function getMessages() {
  global $conn;
  $sql = "SELECT * FROM chat_messages";
  $result = $conn->query($sql);
  $messages = array();
  if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
      $messages[] = $row;
    }
  }
  return $messages;
}

$conn->close();
?>