import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {MediaUpload, RichText} from '@wordpress/block-editor';
import {Button} from '@wordpress/components';
import {Fragment} from 'react';

registerBlockType('klik/right-video-block', {
    title: 'Right video block',
    description: 'Example: Mission and Vision block',
    icon: 'video-alt3',
    category: 'media',
    attributes: {
        videoUrl: {type: 'string'},
        firstBlockTitle: {type: 'string'},
        firstBlockDescription: {type: 'string'},
        secondBlockTitle: {type: 'string'},
        secondBlockDescription: {type: 'string'},
    },

    edit: (props) => {
        const {attributes, setAttributes} = props;
        const {firstBlockTitle, firstBlockDescription, secondBlockTitle, secondBlockDescription, videoUrl} = attributes;

        const onSelectVideo = (media) => {
            setAttributes({videoUrl: media.url});
        };

        const onDeleteVideo = () => {
            setAttributes({videoUrl: null});
        };

        return (
            <div className="custom-video-block-editor">
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                    <div style={{border: '1px solid rgba(0, 0, 83, 0.2)', borderRadius: '10px', padding: '15px'}}>
                        <RichText
                            tagName='h4'
                            key='firstBlockTitle'
                            value={firstBlockTitle}
                            placeholder='Title'
                            onChange={(value) => setAttributes({firstBlockTitle: value})}
                        />
                        <RichText
                            tagName='p'
                            key='firstBlockDescription'
                            value={firstBlockDescription}
                            placeholder='Description'
                            onChange={(value) => setAttributes({firstBlockDescription: value})}
                        />
                    </div>
                    <div style={{border: '1px solid rgba(0, 0, 83, 0.2)', borderRadius: '10px', padding: '15px'}}>
                        <RichText
                            tagName='h4'
                            key='secondBlockTitle'
                            value={secondBlockTitle}
                            placeholder='Title'
                            onChange={(value) => setAttributes({secondBlockTitle: value})}
                        />
                        <RichText
                            tagName='p'
                            key='secondBlockDescription'
                            value={secondBlockDescription}
                            placeholder='Description'
                            onChange={(value) => setAttributes({secondBlockDescription: value})}
                        />
                    </div>
                </div>
                <MediaUpload
                    onSelect={onSelectVideo}
                    allowedTypes={['video']}
                    value={videoUrl}
                    render={({open}) => (
                        <Fragment>
                            <Button className="components-button is-button is-default is-large" onClick={open}>
                                {!videoUrl ? 'Upload Video' : 'Change Video'}
                            </Button>
                            {videoUrl && (
                                <Button className="components-button is-button is-default is-large"
                                    onClick={onDeleteVideo}>
                                    Delete Video
                                </Button>
                            )}
                        </Fragment>
                    )}
                />
                {videoUrl && (
                    <div style={{width: '100%', height: '200px', overflow: 'hidden'}}>
                        <video
                            src={videoUrl}
                            controls
                            style={{width: '100%', marginTop: '10px'}}
                        />
                    </div>
                )}
            </div>
        );
    },

    save: ({attributes}) => {
        const {firstBlockTitle, firstBlockDescription, secondBlockTitle, secondBlockDescription, videoUrl} = attributes;

        return (
            <>
                <section id="mission-and-vision-section">
                    <div className="section-wrapper-1127 mission-and-vision-section">
                        <div className="info">
                            <div className="info-item">
                                <h4>{firstBlockTitle}</h4>
                                <p>{firstBlockDescription}</p>
                            </div>
                            <div className="info-item">
                                <h4>{secondBlockTitle}</h4>
                                <p>{secondBlockDescription}</p>
                            </div>
                        </div>
                        <div className="video">
                            <video autoPlay={true} loop={true} muted={true} poster={videoUrl}>
                                <source src={videoUrl} type="video/mp4"/>
                            </video>
                        </div>
                    </div>
                </section>
            </>
        );
    },
});
