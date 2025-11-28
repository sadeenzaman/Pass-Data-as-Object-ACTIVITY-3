import React from 'React';
import reactDOM from 'Ract-dom';

class Customer extends React.Component {
    render() {
        return <h2>I am from {this.props.customerDetails.country}!</h2>;
    }
}

class Details extends React.Component {
    render() {
        const customerinfo = {city:'Banglore', country:'India'};
        return (
            <div>
                <h1>Hello</h1>
                Customer customerDetails={customerinfo} />
            </div>
        );
    }
}

reactDOM.render(<Details />, document.getElementById('root'));