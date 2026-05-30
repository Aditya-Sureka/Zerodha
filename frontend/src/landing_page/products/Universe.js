import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/zerodhaFundhouse.png"
            alt=""
            style={{ height: "55px" }}
          />
          <p className="text-small text-muted mt" style={{lineHeight: "20px",marginTop: "20px", color: "#424242"}}>
            Our asset management venture <br></br>
            that is creating simple and transparent index <br></br>
            funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/sensibullLogo.svg"
            alt=""
            style={{ height: "40px" }}
          />
          <p className="text-small text-muted" style={{lineHeight: "20px",marginTop: "35px", color: "#424242",position:"relative"}}>
            {" "}
            Options trading platform that lets you <br></br>
            create strategies, analyze positions,and examine <br></br>
            data points like open interest, FII/DII, and more.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/tijori.svg" alt="" style={{ height: "55px" }} />
          <p className="text-small text-muted" style={{lineHeight: "20px",marginTop: "20px", color: "#424242",position:"relative"}}>
            {" "}
            Investment research platform <br></br>
            that offers detailed insights on stocks, <br></br>
            sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/streakLogo.png" alt="" style={{ height: "40px" }} />
          <p className="text-small text-muted" style={{lineHeight: "20px",marginTop: "20px", color: "#424242",position:"relative"}}>
            {" "}
            Systematic trading platform <br></br>
            that allows you to create and backtest <br></br>
            strategies without coding.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/smallcaseLogo.png"
            alt=""
            style={{ height: "40px" }}
          />
          <p className="text-small text-muted" style={{lineHeight: "20px",marginTop: "25px", color: "#424242",position:"relative"}} >
            {" "}
            Thematic investment platform <br></br>
            that helps you invest in diversified <br></br>
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 p-3 mt-5" >
          <img src="media/dittoLogo.png" alt="" style={{ height: "40px" }} />
          <p className="text-small text-muted" style={{lineHeight: "20px",marginTop: "25px", color: "#424242",position:"relative"}}>
            {" "}
            Personalized advice on life <br></br>
            and health insurance.No spam <br></br>
            and no mis-selling.
          </p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5 "
          style={{ width: "20%", margin: "0 auto", marginTop: "25px"}} >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
