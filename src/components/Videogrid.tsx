import React, { useEffect, useState } from "react";
import Videocard from "./videocard";
import axiosInstance from "../lib/axiosinstance"; // use correct path

const Videogrid = () => {
  const [videos, setvideo] = useState<any[]>([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const fetchvideo = async () => {
      try {
        const res = await axiosInstance.get("/video/getall");
        console.log(res.data); // Check here
        setvideo(res.data);
      } catch (error) {
        console.log("Error fetching videos:", error);
      } finally {
        setloading(false);
      }
    };
    fetchvideo();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {loading ? (
        <>Loading..</>
      ) : (
        Array.isArray(videos) &&
        videos.map((video) => <Videocard key={video._id} video={video} />)
      )}
    </div>
  );
};

export default Videogrid;
