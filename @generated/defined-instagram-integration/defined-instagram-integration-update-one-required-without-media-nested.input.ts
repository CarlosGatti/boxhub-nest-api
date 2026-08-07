import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateWithoutMediaInput } from './defined-instagram-integration-create-without-media.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput } from './defined-instagram-integration-create-or-connect-without-media.input';
import { DefinedInstagramIntegrationUpsertWithoutMediaInput } from './defined-instagram-integration-upsert-without-media.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { DefinedInstagramIntegrationUpdateToOneWithWhereWithoutMediaInput } from './defined-instagram-integration-update-to-one-with-where-without-media.input';

@InputType()
export class DefinedInstagramIntegrationUpdateOneRequiredWithoutMediaNestedInput {

    @Field(() => DefinedInstagramIntegrationCreateWithoutMediaInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateWithoutMediaInput)
    create?: DefinedInstagramIntegrationCreateWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput)
    connectOrCreate?: DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationUpsertWithoutMediaInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpsertWithoutMediaInput)
    upsert?: DefinedInstagramIntegrationUpsertWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationUpdateToOneWithWhereWithoutMediaInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpdateToOneWithWhereWithoutMediaInput)
    update?: DefinedInstagramIntegrationUpdateToOneWithWhereWithoutMediaInput;
}
