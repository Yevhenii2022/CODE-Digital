import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {MediaUpload, InnerBlocks} from '@wordpress/block-editor';
import {Button} from '@wordpress/components';
import {addFilter} from '@wordpress/hooks';

registerBlockType('custom/custom-background-block', {
    title: 'Custom Background Block',
    icon: 'format-image',
    category: 'design',

    attributes: {
        backgroundImg: {type: 'string'},
    },

    edit: ({attributes, setAttributes}) => {
        const {backgroundImg} = attributes;

        function onImageSelect(image) {
            setAttributes({backgroundImg: image.sizes.full.url});
        }

        return (
            <div
                className="custom-background-block"
                style={{backgroundImage: `url(${backgroundImg})`}}
            >
                <MediaUpload
                    onSelect={onImageSelect}
                    allowedTypes={['image']}
                    value={backgroundImg}
                    render={({open}) => (
                        <Button
                            className="button button-large"
                            onClick={open}
                        >
                            {!backgroundImg ? 'Upload Image' : 'Change Image'}
                        </Button>
                    )}
                />
                <InnerBlocks />
            </div>
        );
    },

    save: ({attributes}) => {
        const {backgroundImg} = attributes;
        return (
            <div
                className="custom-background-block"
                style={{backgroundImage: `url(${backgroundImg})`}}
            >
                <div className="custom-background-block-inner">
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    },
});

addFilter('blocks.registerBlockType', 'custom/custom-background-block', (settings) => {
    if (settings.name === 'custom/custom-background-block') {
        settings.attributes = {
            ...settings.attributes,
            backgroundImg: {
                type: 'string',
                default: '',
            },
        };
    }
    return settings;
});
