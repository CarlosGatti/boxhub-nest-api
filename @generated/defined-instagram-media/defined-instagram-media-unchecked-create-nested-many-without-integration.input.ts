import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramMediaCreateWithoutIntegrationInput } from './defined-instagram-media-create-without-integration.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput } from './defined-instagram-media-create-or-connect-without-integration.input';
import { DefinedInstagramMediaCreateManyIntegrationInputEnvelope } from './defined-instagram-media-create-many-integration-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';

@InputType()
export class DefinedInstagramMediaUncheckedCreateNestedManyWithoutIntegrationInput {

    @Field(() => [DefinedInstagramMediaCreateWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaCreateWithoutIntegrationInput)
    create?: Array<DefinedInstagramMediaCreateWithoutIntegrationInput>;

    @Field(() => [DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput)
    connectOrCreate?: Array<DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput>;

    @Field(() => DefinedInstagramMediaCreateManyIntegrationInputEnvelope, {nullable:true})
    @Type(() => DefinedInstagramMediaCreateManyIntegrationInputEnvelope)
    createMany?: DefinedInstagramMediaCreateManyIntegrationInputEnvelope;

    @Field(() => [DefinedInstagramMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>>;
}
