import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateWithoutMediaInput } from './defined-instagram-integration-create-without-media.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput } from './defined-instagram-integration-create-or-connect-without-media.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';

@InputType()
export class DefinedInstagramIntegrationCreateNestedOneWithoutMediaInput {

    @Field(() => DefinedInstagramIntegrationCreateWithoutMediaInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateWithoutMediaInput)
    create?: DefinedInstagramIntegrationCreateWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput)
    connectOrCreate?: DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;
}
