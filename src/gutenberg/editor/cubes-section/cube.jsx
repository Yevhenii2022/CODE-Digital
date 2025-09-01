import * as React from 'react';
import {getBlockDefaultClassName, registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

import {BLOCK_NAME as PARENT_BLOCK_NAME} from './cubes';

export const BLOCK_NAME = 'klik/cube-item'

const config = {
    title: 'Cube',
    icon: 'editor-help',
    category: 'sections',
    parent: [PARENT_BLOCK_NAME],
    keywords: ['cube'],
    supports: {
        customClassName: true,
        className: true,
        align: true,
        html: true,
        anchor: true,
        reusable: true,
    },
    attributes: {
        instanceId: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        const divStyle = {
            padding: '15px',
            backgroundColor: 'rgba(0, 0, 83, 0.85)',
            margin: '10px 0',
            color: '#fff'
        };
        return (
            <div style={divStyle}>
                <InnerBlocks/>
            </div>
        )
    },
    save(props) {
        const defaultClassName = getBlockDefaultClassName(BLOCK_NAME);
        const {className} = props.attributes;

        return (
            <div className={`${defaultClassName} ${className} cube cube-t 
            revealator-fadein revealator-slideup revealator-once revealator-duration`}>
                <InnerBlocks.Content />
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
