import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {RichText} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/timetable-item';
import {BLOCK_NAME as PARENT_BLOCK_NAME} from './timetable';

const config = {
    title: 'Timetable Item',
    icon: 'book-alt',
    category: 'layout',
    parent: [PARENT_BLOCK_NAME],
    keywords: ['timetable'],
    supports: {
        customClassName: false,
        className: false,
        align: false,
        html: false,
        anchor: false,
        reusable: true,
    },
    attributes: {
        instanceId: {type: 'string'},
        year: {type: 'string'},
        title: {type: 'string'},
        description: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        const {setAttributes, attributes} = props;
        const {year, title, description} = attributes;
        const divStyle = {
            display: 'flex',
            padding: '15px',
            border: '1px solid #0081c9',
            justifyContent: 'space-around'
        };
        const richTextStyle = {
            flex: '1',
            margin: '0 10px'
        };
        return (
            <div style={divStyle}>
                <RichText
                    key='year'
                    tagName='p'
                    value={year}
                    formattingControls={[]}
                    placeholder='Year...'
                    onChange={(value) => setAttributes({year: value})}
                    style={richTextStyle}
                />
                <RichText
                    key='title'
                    tagName='p'
                    value={title}
                    formattingControls={[]}
                    placeholder='Title...'
                    onChange={(value) => setAttributes({title: value})}
                    style={richTextStyle}
                />
                <RichText
                    key='description'
                    tagName='p'
                    value={description}
                    formattingControls={[]}
                    placeholder='Description...'
                    onChange={(value) => setAttributes({description: value})}
                    style={richTextStyle}
                />
            </div>
        )
    },
    save(props) {
        const {year, title, description} = props.attributes;
        return (
            <div className={'timetable-item'}>
                <div className="timetable-item-title-row">
                    <div className="timetable-item-date">{year}</div>
                    <div className="timetable-item-title">{title}</div>
                </div>
                <div className="timetable-point">
                    <div className="timetable-item-description">{description}</div>
                </div>
            </div>
        )
    }
}

registerBlockType(BLOCK_NAME, config);
