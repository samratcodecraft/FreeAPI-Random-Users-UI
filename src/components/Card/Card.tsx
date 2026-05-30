import "./Card.css";
import type { User } from "../../App";
type CardProps = {
  user: User | null;
};
export const Card = ({ user }: CardProps) => {
  return (
    <div className="user-card">
      <div className="avatar-container">
        <img
          src={user?.picture.large}
          alt={user?.name.first}
          className="user-avatar"
        />

        <span className="user-age">{user?.dob.age} yrs</span>
      </div>

      <h1 className="user-name">
        {user?.name.first} {user?.name.last}
      </h1>

      <p className="user-username">@{user?.login.username}</p>

      <div className="user-details">
        <p className="detail-item">
          <span className="icon">📧</span>
          {user?.email}
        </p>

        <p className="detail-item">
          <span className="icon">📍</span>
          {user?.location.city}, {user?.location.country}
        </p>

        <p className="detail-item">
          <span className="icon">📞</span>
          {user?.phone}
        </p>
      </div>
    </div>
  );
};
