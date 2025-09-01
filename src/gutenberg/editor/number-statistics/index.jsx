import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {RichText} from '@wordpress/block-editor';

registerBlockType('your-theme/number-statistics', {
    title: 'Number Statistics',
    icon: 'analytics',
    category: 'layout',
    attributes: {
        numberOne: {
            type: 'string',
        },
        descriptionOne: {
            type: 'string',
        },
        numberTwo: {
            type: 'string',
        },
        descriptionTwo: {
            type: 'string',
        },
        numberThree: {
            type: 'string',
        },
        descriptionThree: {
            type: 'string',
        },
    },

    edit: (props) => {
        const {attributes, setAttributes} = props;

        const onChangeAttribute = (attrName, value) => {
            setAttributes({[attrName]: value});
        };

        const divStyle = {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '30px'
        };

        return (
            <div style={divStyle}>
                <div>
                    <RichText
                        tagName="p"
                        value={attributes.numberOne}
                        onChange={(value) => onChangeAttribute('numberOne', value)}
                        placeholder="Enter number..."
                    />
                    <RichText
                        tagName="p"
                        className="description-one"
                        value={attributes.descriptionOne}
                        onChange={(value) => onChangeAttribute('descriptionOne', value)}
                        placeholder="Enter description..."
                    />
                </div>
                <div>
                    <RichText
                        tagName="p"
                        value={attributes.numberTwo}
                        onChange={(value) => onChangeAttribute('numberTwo', value)}
                        placeholder="Enter number..."
                    />
                    <RichText
                        tagName="p"
                        className="description-two"
                        value={attributes.descriptionTwo}
                        onChange={(value) => onChangeAttribute('descriptionTwo', value)}
                        placeholder="Enter description..."
                    />
                </div>
                <div>
                    <RichText
                        tagName="p"
                        value={attributes.numberThree}
                        onChange={(value) => onChangeAttribute('numberThree', value)}
                        placeholder="Enter percent..."
                    />
                    <RichText
                        tagName="p"
                        className="description-three"
                        value={attributes.descriptionThree}
                        onChange={(value) => onChangeAttribute('descriptionThree', value)}
                        placeholder="Enter description..."
                    />
                </div>
            </div>
        );
    },

    save: (props) => {
        const {attributes} = props;
        return (
            <div className="section-wrapper-1127 numbers-statistic-wrapper homepage">
                <div>
                    <p className="green-number revealator-zoomout revealator-once revealator-within number-one">
                        {attributes.numberOne}
                    </p>
                    <p className="description-one">
                        {attributes.descriptionOne}
                    </p>
                </div>
                <div>
                    <p className="green-number revealator-zoomout revealator-once revealator-within number-two">
                        {attributes.numberTwo}
                    </p>
                    <p className="description-two">
                        {attributes.descriptionTwo}
                    </p>
                </div>
                <div>
                    <p className="green-number revealator-zoomout revealator-once percent revealator-within">
                        {attributes.numberThree}
                    </p>
                    <p className="description-three">
                        {attributes.descriptionThree}
                    </p>
                </div>
            </div>
        );
    }
});
