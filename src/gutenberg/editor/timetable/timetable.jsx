import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './timetable-item';

export const BLOCK_NAME = 'klik/timetable'

const config = {
    title: 'Timetable',
    icon: 'editor-help',
    category: 'section',
    keywords: ['timetable'],
    supports: {
        customClassName: false,
        className: false,
        align: false,
        html: false,
        anchor: false,
        reusable: false,
    },
    attributes: {
        instanceId: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        return (
            <InnerBlocks
                allowedBlocks={[CHILDREN_BLOCK_NAME]}
                template={[
                    [CHILDREN_BLOCK_NAME, {}],
                ]}
            />
        )
    },
    save() {
        return (
            <div className={'timetable-container'}>
                <InnerBlocks.Content />
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
