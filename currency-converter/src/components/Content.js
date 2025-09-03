import React from "react";

class Content extends React.Component {

    constructor( props ) {
        super( props );
        this.state =  {
            curr: "USD",
            codes: "Codes",
            json: "Data"
        }
    }

    setCurrency = (e) => {
        const currency = e.target.id;
        this.setState({curr: currency});
        const api = "https://v6.exchangerate-api.com/v6/6b3b32550996b8d89ffa4f0e/latest/" + currency;
        fetch(api)
            .then(response => response.json()) 
            .then(data => {
                this.setState({json: data});
            })
    }

    componentDidMount() {
        fetch("https://v6.exchangerate-api.com/v6/6b3b32550996b8d89ffa4f0e/codes")
            .then(response => response.json()) 
            .then(data => {
                this.setState({codes: data});
            })
        fetch("https://v6.exchangerate-api.com/v6/6b3b32550996b8d89ffa4f0e/latest/USD")
            .then(response => response.json()) 
            .then(data => {
                this.setState({json: data});
            })
    }

    render() {
        return (
            <>
            <h1 className="heading">Currency Converter</h1>
            <button type="button" className="option" id="USD" onClick={this.setCurrency}>USD</button>
            <button type="button" className="option" id="EUR" onClick={this.setCurrency}>EUR</button>
            <button type="button" className="option" id="GBP" onClick={this.setCurrency}>GBP</button>
            <button type="button" className="option" id="CAD" onClick={this.setCurrency}>CAD</button>
            <button type="button" className="option" id="JPY" onClick={this.setCurrency}>JPY</button>
            <button type="button" className="option" id="CNY" onClick={this.setCurrency}>CNY</button>
            <button type="button" className="option" id="AUD" onClick={this.setCurrency}>AUD</button>
            <p className="base-curr">Base Currency: {this.state.curr}</p>
            <table>
            <tbody>
                <tr>
                    <th>Currency</th>
                    <th>Currency Name</th>
                    <th>Exchange Rate for 1 {this.state.curr}</th>
                </tr>  

                {this.state.codes.supported_codes && this.state.codes.supported_codes.map(code => (

                    <tr>
                        <td>{code[0]}</td>
                        <td>{code[1]}</td>
                        <td>{this.state.json.conversion_rates && this.state.json.conversion_rates[code[0]]}</td>
                    </tr>

                ))}

                </tbody>
            </table>
            </>
        );
    }
}

export default Content;
