import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img
              src="media/logo.svg"
              style={{ width: "50%" }}
              alt="OpenAccount"
            />
            <p>
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>
          <div className="col -3">
            <ul className="list-style">
              <li className="nav-head">Company</li>

              {/* <p>Company</p> */}
              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  About
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Products
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Pricing
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Referral programme
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Careers
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Zerodha.tech
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Press & media
                </a>{" "}
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Zerodha cares (CSR)
                </a>{" "}
              </li>
            </ul>
          </div>

          <div className="col-3">
            <ul className="list-style">
              <li className="nav-head">Support</li>

              {/* <p>Support</p> */}
              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Contact
                </a>
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Support portal
                </a>
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Z-Connect blog
                </a>
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  List of charges
                </a>
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Downloads & resources
                </a>
              </li>
            </ul>
          </div>

          <div className="col-3">
            <ul className="list-style">
              <li className="nav-head">Account</li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links ">
                  Open an account
                </a>
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  Fund transfer
                </a>
              </li>

              <li>
                <a
                  href="/"
                  style={{ textDecoration: "none" }}
                  className="text-muted Links">
                  60 day challenge
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* <div
          className="mt-5 text-muted footer-info"
          style={{ fontSize: "14px" }}>
          <p className="Info">
            Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
            no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
            Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity
            Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001
            – SEBI Registration no.: INZ000038238 Registered Address: Zerodha
            Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence
            Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka,
            India. For any complaints pertaining to securities broking please
            write to complaints@zerodha.com, for DP related to dp@zerodha.com.
            Please ensure you carefully read the Risk Disclosure Document as
            prescribed by SEBI | ICF
          </p>

          <p className="Info">
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p className="Info">
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p className="Info">
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div> */}
        <div className="mt-5 footer-info">
  <p className="Info">
    Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
    no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
    Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity
    Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001
    – SEBI Registration no.: INZ000038238 Registered Address: Zerodha
    Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence
    Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka,
    India. For any complaints pertaining to securities broking please
    write to <a href="mailto:complaints@zerodha.com" style={{ textDecoration: "none" }}>complaints@zerodha.com</a>,
    for DP related to <a href="mailto:dp@zerodha.com" style={{ textDecoration: "none" }}>dp@zerodha.com</a>.
    Please ensure you carefully read the Risk Disclosure Document as
    prescribed by SEBI | ICF
  </p>

  <p className="Info">
    Procedure to file a complaint on SEBI SCORES: Register on SCORES
    portal. Mandatory details for filing complaints on SCORES: Name,
    PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
    Communication, Speedy redressal of the grievances
  </p>

  <p className="Info">
    Investments in securities market are subject to market risks; read
    all the related documents carefully before investing.
  </p>

  <p className="Info">
    "Prevent unauthorised transactions in your account. Update your
    mobile numbers/email IDs with your stock brokers. Receive
    information of your transactions directly from Exchange on your
    mobile/email at the end of the day. Issued in the interest of
    investors. KYC is one-time exercise while dealing in securities
    markets - once KYC is done through a SEBI registered intermediary
    (broker, DP, Mutual Fund etc.), you need not undergo the same
    process again when you approach another intermediary." Dear
    Investor, if you are subscribing to an IPO, there is no need to
    issue a cheque. Please write the Bank account number and sign the
    IPO application form to authorize your bank to make payment in case
    of allotment. In case of non-allotment, the funds will remain in
    your bank account. As a business, we don't give stock tips, and
    have not authorized anyone to trade on behalf of others. If you find
    anyone claiming to be part of Zerodha and offering such services, please
    <a href="/" target="_blank" style={{ textDecoration: "none" }}> create a ticket here</a>.
  </p>
</div>
 <div className="footer-graveyard-links text-centre">
  <ul>
    <li><a href="https://nseindia.com">NSE</a></li>
    <li><a href="https://www.bseindia.com/">BSE</a></li>
    <li><a href="https://www.mcxindia.com/">MCX</a></li>
    <li><a href="https://zerodha.com/terms-and-conditions/">Terms & conditions</a></li>
    <li><a href="https://zerodha.com/policies-and-procedures/">Policies & procedures</a></li>
    <li><a href="https://zerodha.com/privacy-policy/">Privacy Policy</a></li>
    <li><a href="https://zerodha.com/disclosure/">Disclosure</a></li>
    <li><a href="https://zerodha.com/investor-attention/">For investor's attention</a></li>
    <li><a href="https://zerodha.com/tos/investor-charter/">Investor charter</a></li>
  </ul>
 </div>
      </div>
    </footer>
  );
}

export default Footer;
