import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {RichText} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/step'

const config = {
    title: 'Step',
    icon: 'book-alt',
    category: 'sections',
    parent: ['klik/steps'],
    keywords: ['step'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
        title: {type: 'string'},
        description: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        const {attributes, setAttributes} = props;
        const {title, description} = attributes;
        return (
            <>
                <RichText
                    tagName="p"
                    value={title}
                    onChange={(value) => setAttributes({title: value})}
                    placeholder="Title"
                />
                <RichText
                    tagName="description"
                    value={description}
                    onChange={(value) => setAttributes({description: value})}
                    placeholder="Description"
                />
            </>
        )
    },
    save(props) {
        const {title, description} = props.attributes;
        return (
            <div className={'step-item'}>
                <p className="title">{title}</p>
                <p className="description">{description}</p>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
