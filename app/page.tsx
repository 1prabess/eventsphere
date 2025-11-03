import EventCard from "@/components/EventCard";
import ExploreButton from "@/components/ExploreButton";
import { events } from "@/lib/constants";

const Home = () => {
  return (
    <section>
      <div className="my-30">
        <h1 className="text-center">Events near you that you mustn't miss!</h1>
        <p className="text-center mt-4">
          Meetups, Conferences, Announcement, all in one place
        </p>
        <ExploreButton />
      </div>

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;
