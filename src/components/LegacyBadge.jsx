import { Component } from 'react';
export default class LegacyBadge extends Component {
  render() {
    const { label } = this.props;
    return <span className="badge">{label}</span>;
  }
}
