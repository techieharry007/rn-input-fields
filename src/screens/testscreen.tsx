import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { View, Text, TextInput, Button, Pressable, ScrollView,Alert,TouchableOpacity } from "react-native";
const API_URL = "http://192.168.31.164:3000/api";
const SOCKET_URL = "http://192.168.31.164:3000";
import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV()
const IDS = [
  "696a6f481ba2135fabd1199d",
  "696a6aa9b6570ee88584b9c5",
  "696a6aa4b6570ee88584b9c2",
];
export default function GameDemo() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState({ token: null, id: null, username: null });
  const [users, setUsers] = useState([]);

  // ---------------- GAME STATE ----------------
  const [gameId, setGameId] = useState(null);
  const [puzzle, setPuzzle] = useState("");
  const [guess, setGuess] = useState("");
  const [canPlay, setCanPlay] = useState(false);
  const [round, setRound] = useState(null);
  const [turnId, setTurnId] = useState(null);
  const [challenge, setChallenge] = useState(null);
  // ---------------- LOGS ----------------
  const [logs, setLogs] = useState([]);

  const heartbeatRef = useRef(null);
  const socketRef = useRef(null);

  const log = (msg) => {
    setLogs((prev) => [`${new Date().toLocaleTimeString()} → ${msg}`, ...prev]);
  };

  const createRoom = () => {
    if (!socketRef.current) return;

    socketRef.current.emit(
      "create-room",
      { mode: "BOT", difficulty: "EASY" },
      (res) => {
        if (!res.ok) {
          log(`❌ Failed to create room ${res}`);
          return;
        }
        storage.set("gameId", res.game.id);
        setGameId(res.game.id);
        setPuzzle(res.game.puzzle);
        setRound(res.game.round || 1);
        setTurnId(res.game.turnId);
        log(`🧩 Room created:=========>>`);
      },
    );
  };
  const submitGuess = () => {
    console.log("submitGuess", guess, canPlay, gameId, turnId);
    if (!guess || !canPlay || !gameId) return;
    log(`GUESS SUBMIT PAYLOAD ${turnId}`);
    socketRef.current.emit("guess:submit", {
      gameId,
      letter: guess,
      turnId,
    });
    setCanPlay(false);
    log(`➡️ Guess submitted: ${guess.toUpperCase()}`);
    setGuess("");
  };
  // ---------------- LOGIN ----------------
  const handleLogin = async () => {
    try {
      console.log("handleLogin", username, password);
      const res = await axios.post(`${API_URL}/login`, {
        username,
        password,
      });
      const jwt = res.data.data.token;
      storage.set("token", jwt);
      storage.set("id", res.data.data.user.id);
      storage.set("username", res.data.data.user.username);

      setUser({
        token: jwt,
        id: res.data.data.user.id,
        username: res.data.data.user.username,
      });
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  function connec() {
    const token = storage.getString("token");
    const id = storage.getString("id");
    const username = storage.getString("username");

    setUser({ token, id, username });
  }

  function clearGame() {
    socketRef.current.emit("clear:game",{})
    storage.remove("gameId");
    setGameId(null);
    setPuzzle('');
    setRound(null);
    setTurnId(null);
    setCanPlay(false);
  }

  useEffect(() => {
    const { token, id } = user;
    if (!token || !id) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket"],
      reconnection: true,
    });

    socketRef.current = socket;

    // ---------------- CONNECT ----------------
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      startHeartbeat();
      fetchUsers();

      const gameId = storage.getString("gameId");
      console.log("gameId", gameId);

      if (gameId)
        socket.emit("game:rejoin", { gameId }, (d) => {
          if (d.ok) {
            console.log("Rejoined game", gameId, "successfully");
            // log(`Rejoined game ${gameId} successfully`);
          } else {
            // log(`GAME FINISHED ${gameId}`);
            console.log("GAME FINISHED", gameId);
            storage.removeItem("gameId");
            setGameId(null);
            setPuzzle('');
            setRound(null);
            setTurnId(null);
            setCanPlay(false);
          }
        });
    });

    // ---------------- PRESENCE UPDATE ----------------
    socket.on("user:presence:update", (payload) => {
      setUsers((prev) =>
        prev.map((u) =>
          u._id === payload.userId
            ? { ...u, isOnline: payload.status === "online" }
            : u,
        ),
      );
    });

    socket.on("game:start", (data) => {
      console.log("game:start", data);
      setRound(data.round);
      if (data.currentTurn === user.id) setCanPlay(true);
      storage.set("gameId", data.id);
      setGameId(data.id);
      setPuzzle(data.puzzle);
      setRound(data.round || 1);
      setTurnId(data.turnId);
    //   log(`🎮 Game started  ${JSON.stringify(data)}}`);
    });

    socket.on("turn:continue", ({ playerId, turnId, duration }) => {
      const isMine = playerId === user.id;
      console.log("turn:continue", playerId, turnId, duration);
      setCanPlay(isMine);
      console.log("isMine", isMine);
      setTurnId(turnId);
    //   log(`turn:continue EVENT CALLED ${isMine}`);
    //   log(`DURATION ${duration}${turnId}${playerId}`);
    //   log(isMine ? "🟢 Your turn" : "⏳ Opponent turn");
    });

    socket.on("guess:result", (data) => {
      log(
        `🔤 Guess '${data.letter}' → ${
          data.isCorrect ? "✅ Correct" : "❌ Wrong"
        }`,
      );
      console.log("guess:result", data);
    });

    socket.on("round:completed", (data) => {
    //   log(`🏁 Round completed | Winner: ${data.winner}`);
      console.log("round:completed", data);
      setCanPlay(false);
    });

    socket.on("round:winner", (data) => {
    //   log(`🏁 Round WINNER WINNER | Winner: ${data.winner}`);
      console.log("round:winner", data);
    });

    socket.on("round:start", (data) => {
    //   log(`🏁 Round START | START HERE: ${data.duration}`);
      console.log("round:start", data);
    });

    socket.on("challenge:received", (data) => {
    //   console.log("challenge:received", data);
    //    Alert.alert("Challenge Received",data.fromUserId);
    //    return;
      const list = challenge;
      console.log("list", list);
      console.log("data", data);
      const R = list?.some((c) => c?.challengeId === data.challengeId);
    //   log(`HAS SOME DATA ${R}`);
    console.log("R", R);
      if (list?.some((c) => c?.challengeId === data.challengeId)) {
        return;
      }
      console.log("data", data);
      setChallenge((prev) => [...(prev || []), data]);
    });

    socket.on("challenge:accepted", (data) => {
      console.log("challenge:accepted", data);
    //   log(`🏁 CHALLENGE ACCEPTED: ${data}`);
    });

    socket.on("challenge:rejected", (data) => {
      console.log("challenge:rejected", data);
    //   log(`🏁 CHALLENGE REJECTED: ${data}`);
    });

    socket.on("challenge:expired", (data) => {
      console.log("challenge:expired", data);
    //   log(`🏁 CHALLENGE expired: ${data}`);
    });

    socket.on("turn:timeout", (data) => {
      console.log("turn:timeout", data);
    //   log(`🏁 timeout called: ${JSON./stringify(data)}`);
    });

    socket.on("game:over", (data) => {
        setGameId('');
        setPuzzle('');
        setRound(null);
        setTurnId(null);
        setCanPlay(null);
    });

    socket.on("game:sync", (data) => {
    //   log(
    //     `🏆GAME SYNC DATA ${JSON.stringify(data.game.id)} ${data.game.puzzle} ${
    //       data.game.round
    //     } ${data.game.turnId} ${data.canPlay}`,
    //   );
      console.log("game:sync", data,'data.canPlay}',data.canPlay,'data.game.turnId',data.game.turnId);
      if(data.game.status === "GAME_OVER"){
        setGameId(null);
        setPuzzle('');
        setRound(null);
        setTurnId(null);
        setCanPlay(false);
        log(`🏆GAME SYNC DATA ${data.remainingTime} ${data.canPlay}`);
        setCanPlay(false);
        storage.removeItem("gameId");
        socket.emit("clear:game",{})
        return;
      }s
      setGameId(data.game.id);
      setPuzzle(data.game.puzzle);
      setRound(data.game.round || 1);
      setTurnId(data.game.turnId);
    //   log(`🏆GAME SYNC DATA ${data.remainingTime} ${data.canPlay}`);
      setCanPlay(data.canPlay);
    });

    // ---------------- DISCONNECT ----------------
    socket.on("disconnect", () => {
      console.log("Socket disconnected");
      stopHeartbeat();
    });

    socket.on("test:claim", () => {
    //   log("test:claim EVENT CALLED");
      console.log("test:claim EVENT CALLED");
      sendChallenge("");
    });

    // ---------------- CLEANUP ----------------
    return () => {
      stopHeartbeat();
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user]);

  function handleFakeEvent() {
    if (socketRef.current) {
      socketRef.current.emit("test:claim");
    }
  }
  const sendChallenge = (opponentId) => {
    log(`CHALLENGE SEND TO ${opponentId}`);

    if (!socketRef.current) return;
    log(`CHALLENGE SEND TO INSIDE ${opponentId}`);
    const payload = {
      toUserId:
       opponentId,
      difficulty: "EASY",
      avatar1:
        "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/135bfa79-b0f9-4ca9-95ba-b81f8f61c8ab/dhsxvbo-55be135b-4d19-406a-a79f-34e7c7840272.png/v1/fill/w_1280,h_1280/toon_link_in_my_avatar_style_by_bluetoad_10_dhsxvbo-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI4MCIsInBhdGgiOiIvZi8xMzViZmE3OS1iMGY5LTRjYTktOTViYS1iODFmOGY2MWM4YWIvZGhzeHZiby01NWJlMTM1Yi00ZDE5LTQwNmEtYTc5Zi0zNGU3Yzc4NDAyNzIucG5nIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.s3OHmq1p5AR_N_yE-YoRLOTmpj03TbnPohMY3BvjU1Q",
      avatar2:
        "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/135bfa79-b0f9-4ca9-95ba-b81f8f61c8ab/dhsxvbo-55be135b-4d19-406a-a79f-34e7c7840272.png/v1/fill/w_1280,h_1280/toon_link_in_my_avatar_style_by_bluetoad_10_dhsxvbo-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI4MCIsInBhdGgiOiIvZi8xMzViZmE3OS1iMGY5LTRjYTktOTViYS1iODFmOGY2MWM4YWIvZGhzeHZiby01NWJlMTM1Yi00ZDE5LTQwNmEtYTc5Zi0zNGU3Yzc4NDAyNzIucG5nIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.s3OHmq1p5AR_N_yE-YoRLOTmpj03TbnPohMY3BvjU1Q",
      username1: "James",
      username2: "Jaggi",
      rank1: "#222",
      rank2: "#234",
      level1: "BEGINNER",
      level2: "BEGINNER",
    };
    log(`CHALLENGE SEND PAYLOAD ${JSON.stringify(payload)}`);
    socketRef.current.emit(
      "send-challenge",
      { difficulty: "EASY", ...payload },
      (res) => {
        if (!res.ok) {
          log(`❌ Failed to send challenge ${JSON.stringify(res)}`);
          return;
        }
        log(`🏆 Challenge sent to user ${opponentId}`);
      },
    );
  };

  const handleChallengeAction = (challengeId: string, action: boolean) => {
    if (!socketRef.current) return;

    const payload = {
      challengeId,
      isAccepted: action,
    };
    console.log("ACTION PAYLOAD", payload);
    socketRef.current.emit(
      "accept-challenge",
      { difficulty: "EASY", ...payload },
      (res) => {
        if (!res.ok) {
        //   log(`❌ Challenge might expired${res}`);
        console.log("ACTION PAYLOAD", res);
          return;
        }
        // log(`🏆 Challenge action confired  ${challengeId}`);
      },
    );
    setChallenge((prev) => {
      if (!prev || !prev.length) return null;

      const updated = prev.filter((c) => c?.challengeId !== challengeId);

      return updated.length ? updated : null;
    });
  };

  // ---------------- HEARTBEAT ----------------
  const startHeartbeat = () => {
    heartbeatRef.current = setInterval(() => {
      socketRef.current.emit("presence:heartbeat");
      // log("HEARTBEAT CALLED");
    }, 10000);
  };

  const stopHeartbeat = () => {
    if (heartbeatRef.current) {
      clearInterval(heartbeatRef.current);
    }
  };

  // ---------------- FETCH USERS ----------------
  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_URL}/users?page=1`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      const fetchedUsers = res.data.data;
      console.log("fetchedUsers", fetchedUsers);

      setUsers(fetchedUsers);

      // Subscribe to visible users presence
      const userIds = fetchedUsers.map((u) => u._id);
      socketRef.current.emit("presence:subscribe", userIds);
    } catch (err) {
      console.error("Failed to fetch users");
    }
  };

  const logout = () => {
    storage.clearAll()
    setUser({ id: null, token: null, username: "" });

    if (socketRef.current) {
      socketRef.current.emit("user:logout");
      socketRef.current.disconnect();
    }
  };

  // ---------------- CLEANUP ----------------
  useEffect(() => {
    connec();
    return () => {
      if (socketRef.current) socketRef.current.disconnect();
      stopHeartbeat();
    };
  }, []);
  // ---------------- UI ----------------

  return (
    <ScrollView showsVerticalScrollIndicator={false}
    contentContainerStyle={{ flexGrow: 1 }}
    keyboardShouldPersistTaps="handled"
    style={{ flex: 1 }}
    >
    <View style={{ padding: 20 }}>
      {!user.token ? (
        <>
          <Text>Login</Text>
          <TextInput
            placeholder="Username or Email"
            value={username}
            onChangeText={(text) => setUsername(text)}
            style={{ color: "white",fontSize: 30,marginTop: 20 }}
          />
          <View style={{ height: 10 }} />
          <TextInput
            type="password"
            placeholder="Password"
            value={password}
            onChangeText={(text) => setPassword(text)}
            style={{ color: "white",fontSize: 30,marginTop: 20 }}
          />
          <View style={{ height: 10 }} />
          <Pressable onPress={handleLogin}><Text style={{ color: "white",fontSize: 30 }}>Login</Text></Pressable>
        </>
      ) : (
        <>
            <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>
            Users. {user.username} {user.id} 
          </Text>
          <TouchableOpacity onPress={createRoom}><Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>Create Room</Text></TouchableOpacity>
          <TouchableOpacity onPress={handleFakeEvent}><Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>Fake Event</Text></TouchableOpacity>
          <TouchableOpacity onPress={clearGame}><Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>CLEAR GAME</Text></TouchableOpacity>

          {challenge && (
            <TouchableOpacity
              onPress={() =>
                handleChallengeAction(challenge[0].challengeId, true)
              }
              style={{ backgroundColor: "green" }}
            >
               <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>
              challenge (yes) {challenge[0].challengeId}
               </Text>
                </TouchableOpacity>
          )}
          {challenge && (
            <TouchableOpacity
              onPress={() =>
                handleChallengeAction(challenge[0].challengeId, false)
              }
              style={{ backgroundColor: "red" }}
            >
              <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>
              challenge (No)
               </Text>
            </TouchableOpacity>
          )}
          {gameId && (
            <>
              <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>
              Game ID: {gameId}
              </Text>
              <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>
               Round {round}
              </Text>
              <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>
               Puzzle {puzzle}
              </Text>

              <TextInput
                value={guess}
                onChangeText={(text) => setGuess(text)}
                maxLength={1}
                disabled={!canPlay}
                placeholder="Guess letter"
                style={{ color: "white",fontSize: 30,marginTop: 20 }}
              />
                <TouchableOpacity 
                style={{ backgroundColor: canPlay ? "green" : "red" }}
                onPress={submitGuess} disabled={!canPlay}><Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>Submit Guess</Text>
                Submit Guess
              </TouchableOpacity>
            </>
          )}
          <ScrollView>
            {users.map((u) => (
                <TouchableOpacity key={u._id} style={{ color: "white" }}>
                <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>{u.username || u.email} —{" "}</Text>
                <Text style={{ color: u.isOnline ? "green" : "red" }}>
                  {u.isOnline ? "Online" : "Offline"}
                </Text>
                <TouchableOpacity onPress={() => sendChallenge(u._id)}>
                  <Text style={{ color: "white",fontSize: 30,marginTop: 20 }}>challenge</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </>
      )}
      <Pressable onPress={logout}><Text>Logout</Text></Pressable>
     
    </View>
    </ScrollView>
  );
}
