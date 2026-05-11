
<?php
require 'db.php';

$server = "localhost";
$port = 3000;

$socket = socket_create(AF_INET, SOCK_STREAM, SOL_TCP);
socket_bind($socket, $server, $port);
socket_listen($socket, 3);

echo "Server started on port $port\n";

while (true) {
  $client = socket_accept($socket);
  echo "Client connected\n";

  $data = socket_read($client, 1024);
  $data = json_decode($data, true);

  if ($data['type'] == 'newMessage') {
    saveMessage($data['text'], $data['sender'], $data['receiver']);
    $messages = getMessages();
    foreach ($messages as $message) {
      socket_write($client, json_encode($message));
    }
  }

  socket_close($client);
}