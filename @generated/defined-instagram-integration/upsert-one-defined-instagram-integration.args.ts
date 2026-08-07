import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateInput } from './defined-instagram-integration-create.input';
import { DefinedInstagramIntegrationUpdateInput } from './defined-instagram-integration-update.input';

@ArgsType()
export class UpsertOneDefinedInstagramIntegrationArgs {

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationCreateInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateInput)
    create!: DefinedInstagramIntegrationCreateInput;

    @Field(() => DefinedInstagramIntegrationUpdateInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateInput)
    update!: DefinedInstagramIntegrationUpdateInput;
}
