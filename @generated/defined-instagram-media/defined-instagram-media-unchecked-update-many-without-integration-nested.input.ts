import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramMediaCreateWithoutIntegrationInput } from './defined-instagram-media-create-without-integration.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput } from './defined-instagram-media-create-or-connect-without-integration.input';
import { DefinedInstagramMediaUpsertWithWhereUniqueWithoutIntegrationInput } from './defined-instagram-media-upsert-with-where-unique-without-integration.input';
import { DefinedInstagramMediaCreateManyIntegrationInputEnvelope } from './defined-instagram-media-create-many-integration-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { DefinedInstagramMediaUpdateWithWhereUniqueWithoutIntegrationInput } from './defined-instagram-media-update-with-where-unique-without-integration.input';
import { DefinedInstagramMediaUpdateManyWithWhereWithoutIntegrationInput } from './defined-instagram-media-update-many-with-where-without-integration.input';
import { DefinedInstagramMediaScalarWhereInput } from './defined-instagram-media-scalar-where.input';

@InputType()
export class DefinedInstagramMediaUncheckedUpdateManyWithoutIntegrationNestedInput {

    @Field(() => [DefinedInstagramMediaCreateWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaCreateWithoutIntegrationInput)
    create?: Array<DefinedInstagramMediaCreateWithoutIntegrationInput>;

    @Field(() => [DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput)
    connectOrCreate?: Array<DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput>;

    @Field(() => [DefinedInstagramMediaUpsertWithWhereUniqueWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaUpsertWithWhereUniqueWithoutIntegrationInput)
    upsert?: Array<DefinedInstagramMediaUpsertWithWhereUniqueWithoutIntegrationInput>;

    @Field(() => DefinedInstagramMediaCreateManyIntegrationInputEnvelope, {nullable:true})
    @Type(() => DefinedInstagramMediaCreateManyIntegrationInputEnvelope)
    createMany?: DefinedInstagramMediaCreateManyIntegrationInputEnvelope;

    @Field(() => [DefinedInstagramMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>>;

    @Field(() => [DefinedInstagramMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>>;

    @Field(() => [DefinedInstagramMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>>;

    @Field(() => [DefinedInstagramMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>>;

    @Field(() => [DefinedInstagramMediaUpdateWithWhereUniqueWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaUpdateWithWhereUniqueWithoutIntegrationInput)
    update?: Array<DefinedInstagramMediaUpdateWithWhereUniqueWithoutIntegrationInput>;

    @Field(() => [DefinedInstagramMediaUpdateManyWithWhereWithoutIntegrationInput], {nullable:true})
    @Type(() => DefinedInstagramMediaUpdateManyWithWhereWithoutIntegrationInput)
    updateMany?: Array<DefinedInstagramMediaUpdateManyWithWhereWithoutIntegrationInput>;

    @Field(() => [DefinedInstagramMediaScalarWhereInput], {nullable:true})
    @Type(() => DefinedInstagramMediaScalarWhereInput)
    deleteMany?: Array<DefinedInstagramMediaScalarWhereInput>;
}
