import { PureComponent} from 'react'

interface State {
    name: string;
}

class Exercise01 extends PureComponent <string, State> {
    constructor(props: string) {
        super(props);
        this.state = {
            name: 'Nguyen Van A',
        } 
    }     
    render(){
        const { name } = this.state;
        return (
            <h1>{name}</h1>
        )
    }
}

export default Exercise01
