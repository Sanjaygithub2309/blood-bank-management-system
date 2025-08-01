import React from "react";
import bannerImage from "../assets/images/banner.jpg";
import { Link } from "react-router-dom";

const Donor = () => {
    return (
        <div className="row" style={{ marginTop: '20px', marginBottom: '20px' }}>
            <div className="col-sm-6">
                <div className="text-center">
                    <h2 style={{ color: 'red', marginBottom: '20px', marginTop: '20px' }}>Become a Donor</h2>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <div style={{ width: "80%" }}>
                        <p>
                            You're doing something incredible.
                            One donation can save up to three lives.
                            You just became someone’s miracle.
                            In just 15 minutes, you changed a life.
                            Your blood is someone’s second chance.
                            Heroes don’t always wear capes.
                            A little of you goes a long way.
                            Thank you for giving the gift of life.
                            Your kindness flows through someone else now.
                            You gave hope today.

                            A small needle, a huge impact.
                            Someone out there is alive because of you.
                            You donated courage, strength, and healing.
                            You made the world better today.
                            Your blood may be a heartbeat to someone.
                            You gave more than blood—you gave life.
                            Not all superheroes wear suits—some donate.
                            You saved a life without even knowing who.
                            Every drop counts.
                            You made a difference in silence.


                        </p>
                    </div>
                </div>


                <div className="text-center" style={{ marginTop: '20px' }}>
                    <Link to={'/donor-request'} className="btn btn-danger">
                        Join Us
                    </Link>
                </div>
            </div>

            <div className="col-sm-6">
                <img src={bannerImage} style={{ width: '100%' }} alt="Donor Banner" />
            </div>
        </div>
    );
};

export default Donor;
