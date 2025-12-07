import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type props = {
  email: string;
};

const fetchUserByEmail = (email: string) => {
  return axios.get(`http://localhost:4000/users/${email}`);
};

const fetchChannelById = (channelId: string) => {
  return axios.get(`http://localhost:4000/channels/${channelId}`);
};

const DependentQueriesPage = ({ email }: props) => {
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user", email],
    queryFn: () => fetchUserByEmail(email),
    select: (res) => res.data,
  });

  const channelId = user?.channelId;

  const { data: channel, isLoading: channelLoading } = useQuery({
    queryKey: ["channel", channelId],
    queryFn: () => fetchChannelById(channelId),
    enabled: !!channelId,
    select: (res) => res.data,
  });

  if (userLoading) return <p>Loading user...</p>;
  if (channelLoading) return <p>Loading channel...</p>;

  return (
    <div>
      <h2>User: {user?.name}</h2>
      <p>Channel: {channel?.courses}</p>
    </div>
  );
};

export default DependentQueriesPage;
