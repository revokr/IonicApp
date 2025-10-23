import SockJS from "sockjs-client";
import { Client } from '@stomp/stompjs';

const SOCKET_URL = "http://localhost:5000/ws";

export function connectWebSocket(onRefresh: () => void) {
    const socket = new SockJS(SOCKET_URL);
    const stompClient = new Client({
        webSocketFactory: () => socket,
        reconnectDelay: 500, // auto reconnect every 5s
    });

    stompClient.onConnect = () => {
        console.log('Connected to WebSocket');
        stompClient.subscribe('/asculta/curse-updates', (msg) => {
            if (msg.body === 'refresh') {
                console.log('Races updated!');
                onRefresh();
            }
        });
    };

    stompClient.activate();

    return stompClient;
}
