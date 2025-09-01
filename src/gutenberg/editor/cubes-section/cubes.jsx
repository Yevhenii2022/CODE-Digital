import * as React from 'react';
import {useState, useEffect} from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls, MediaUpload, MediaUploadCheck} from '@wordpress/block-editor';
import {Button, PanelBody, ToggleControl} from '@wordpress/components';

import {populateAttributes} from '../../utils';
import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './cube';

export const BLOCK_NAME = 'klik/cubes';

const config = {
    title: 'Cubes section',
    icon: 'editor-help',
    category: 'sections',
    keywords: ['cubes'],
    supports: {
        customClassName: true,
        className: true,
        align: true,
        html: true,
        anchor: true,
        reusable: true,
    },
    attributes: {
        instanceId: {type: 'string'},
        bgImage: {type: 'object'},
        horizontalCubes: {type: 'boolean'},
        cubesGreen: {type: 'boolean'}
    },
    edit: ({attributes, setAttributes}) => {
        populateAttributes({}, attributes.props);
        const {horizontalCubes, cubesGreen} = attributes;

        const [bgImage, setBgImage] = useState(attributes.bgImage);

        useEffect(() => {
            setBgImage(attributes.bgImage);
        }, [attributes.bgImage]);

        const imageUrl = bgImage ? bgImage.url : '';

        const onSelectImage = (value) => {
            setBgImage(value);
            setAttributes({bgImage: value});
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title='Background:'>
                        <MediaUploadCheck>
                            {imageUrl && <img src={imageUrl} alt='Change background' />}
                            <MediaUpload
                                onSelect={onSelectImage}
                                allowedTypes={['image']}
                                value={bgImage ? bgImage.id : ''}
                                render={({open}) => (
                                    <Button isPrimary onClick={open}>
                                        {imageUrl ? 'Change image' : 'Upload Image'}
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
                    </PanelBody>
                    <PanelBody title='Setting'>
                        <ToggleControl
                            label="Horizontal Cubes?"
                            checked={horizontalCubes}
                            onChange={(newValue) => {
                                setAttributes({horizontalCubes: newValue});
                            }}
                        />
                        <ToggleControl
                            label="Green Cubes?"
                            checked={cubesGreen}
                            onChange={(newValue) => {
                                setAttributes({cubesGreen: newValue});
                            }}
                        />
                    </PanelBody>
                </InspectorControls>
                <div style={{
                    backgroundImage: imageUrl ? `url(${imageUrl})` : 'none',
                    minHeight: '250px',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <InnerBlocks
                        allowedBlocks={[CHILDREN_BLOCK_NAME]}
                        template={[
                            [CHILDREN_BLOCK_NAME, {}],
                        ]}
                    />
                </div>
            </>
        );
    },
    save(props) {
        const {bgImage, className, horizontalCubes, cubesGreen} = props.attributes;
        const imageUrl = bgImage ? bgImage.url : '';

        const divStyle = {
            padding: '15px',
            backgroundImage: imageUrl ? `url(${imageUrl})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        };

        const sectionClassName = [
            'section-wrapper-1127',
            'section-cubes',
            horizontalCubes ? 'section-cubes-horizontal' : 'section-cubes-v2',
            cubesGreen ? 'section-cubes-green' : 'section-cubes-blue',
            className ? className : ''
        ].filter(Boolean).join(' ');

        return (
            <div
                className={sectionClassName}
                style={divStyle}>
                <div className="cubes-wrapper">
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    }
};

registerBlockType(BLOCK_NAME, config);
