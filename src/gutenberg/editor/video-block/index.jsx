import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {MediaUpload, InspectorControls} from '@wordpress/block-editor';
import {Button, PanelBody, TextControl} from '@wordpress/components';
import {Fragment} from 'react';

registerBlockType('klik-custom/my-custom-video-block', {
    title: 'Popup Video Block',
    icon: 'video-alt3',
    category: 'media',
    supports: {},
    attributes: {
        videoUrl: {
            type: 'string',
        },
        placeholderUrl: {
            type: 'string',
        },
        youtubeUrl: {
            type: 'string',
        },
    },

    edit: (props) => {
        const {attributes, setAttributes} = props;
        const {videoUrl, placeholderUrl, youtubeUrl} = attributes;

        const onSelectVideo = (media) => {
            setAttributes({videoUrl: media.url});
        };

        const onDeleteVideo = () => {
            setAttributes({videoUrl: null});
        };

        const onSelectPlaceholder = (media) => {
            setAttributes({placeholderUrl: media.url});
        };

        const onDeletePlaceholder = () => {
            setAttributes({placeholderUrl: null});
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title="Video Settings">
                        <MediaUpload
                            onSelect={onSelectVideo}
                            allowedTypes={['video']}
                            value={videoUrl}
                            render={({open}) => (
                                <Fragment>
                                    <Button isPrimary
                                        className="components-button is-button is-default is-large" onClick={open}>
                                        {!videoUrl ? 'Upload Video' : 'Change Video'}
                                    </Button>
                                    {videoUrl && (
                                        <Button isDestructive
                                            className="components-button is-button is-default is-large"
                                            onClick={onDeleteVideo}>
                                            Delete Video
                                        </Button>
                                    )}
                                </Fragment>
                            )}
                        />
                        <TextControl
                            label="YouTube Video URL"
                            value={youtubeUrl}
                            onChange={(value) => setAttributes({youtubeUrl: value})}
                            placeholder="Enter YouTube URL"
                        />
                    </PanelBody>
                </InspectorControls>
                <div className="custom-video-block-editor">
                    {placeholderUrl && (
                        <img src={placeholderUrl} alt="Placeholder" style={{width: '100%', marginTop: '10px'}} />
                    )}
                    <MediaUpload
                        onSelect={onSelectPlaceholder}
                        allowedTypes={['image']}
                        value={placeholderUrl}
                        render={({open}) => (
                            <Fragment>
                                <Button isPrimary
                                    className="components-button is-button is-default is-large" onClick={open}>
                                    {!placeholderUrl ? 'Upload Placeholder' : 'Change Placeholder'}
                                </Button>
                                {placeholderUrl && (
                                    <Button isDestructive
                                        className="components-button is-button is-default is-large"
                                        onClick={onDeletePlaceholder}>
                                        Delete Placeholder
                                    </Button>
                                )}
                            </Fragment>
                        )}
                    />
                </div>
            </>
        );
    },

    save: ({attributes}) => {
        const {videoUrl, placeholderUrl, youtubeUrl} = attributes;
        return (
            <>
                {youtubeUrl ? (
                    <div className={'video-popup-block__youtube'}>
                        <a href={youtubeUrl} data-fancybox data-video={youtubeUrl}>
                            <img src={placeholderUrl} />
                        </a>
                    </div>
                ) : (
                    <div className={'video-popup-block'}>
                        <a href={videoUrl} data-fancybox data-video={videoUrl}>
                            <span />
                            <div className="video-wrapper">
                                <video
                                    src={videoUrl}
                                    controls={false}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    poster={placeholderUrl}
                                    style={{width: '100%'}}
                                />
                            </div>
                        </a>
                    </div>
                )}
            </>
        )
    },
});
