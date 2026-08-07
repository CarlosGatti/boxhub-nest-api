import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationUpdateWithoutConnectedByInput } from './defined-instagram-integration-update-without-connected-by.input';

@InputType()
export class DefinedInstagramIntegrationUpdateWithWhereUniqueWithoutConnectedByInput {

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationUpdateWithoutConnectedByInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateWithoutConnectedByInput)
    data!: DefinedInstagramIntegrationUpdateWithoutConnectedByInput;
}
