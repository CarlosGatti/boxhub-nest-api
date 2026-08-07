import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramMediaCreateManyIntegrationInput } from './defined-instagram-media-create-many-integration.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedInstagramMediaCreateManyIntegrationInputEnvelope {

    @Field(() => [DefinedInstagramMediaCreateManyIntegrationInput], {nullable:false})
    @Type(() => DefinedInstagramMediaCreateManyIntegrationInput)
    data!: Array<DefinedInstagramMediaCreateManyIntegrationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
