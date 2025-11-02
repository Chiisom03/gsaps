const Info = () => {
  return (
    <div className="w-screen h-full min-h-svh bg-background flex">
      <div className="flex-1 nth-[2]:flex nth-[2]:items-center nth-[2]:justify-center nth-[2]:p-[2em]">
        <img src="/iris2.jpg" alt="iris" />
      </div>

      <div className="flex-1 nth-[2]:flex nth-[2]:items-center nth-[2]:justify-center nth-[2]:p-[2em]">
        <p className="font-bold text-[2rem] text-white text-center clip-path-polygon">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat, maxime. Nemo necessitatibus ducimus quos quod. Nam animi totam placeat saepe reiciendis expedita officia quo ipsum reprehenderit ducimus, omnis, at commodi.
        </p>
      </div>
    </div>);
};

export default Info;