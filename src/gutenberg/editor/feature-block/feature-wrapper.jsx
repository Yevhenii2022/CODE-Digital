import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './feature-item';

export const BLOCK_NAME = 'klik/feature-items'

const config = {
    title: 'Features',
    icon: 'editor-help',
    category: 'sections',
    keywords: ['features'],
    supports: {},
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
    save(props) {
        const {attributes} = props;
        const {classNames} = attributes;

        return (
            <div className={`section-wrapper-1127 ${classNames}`}>
                <div className="features-wrapper">
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
