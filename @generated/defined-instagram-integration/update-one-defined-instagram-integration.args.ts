import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationUpdateInput } from './defined-instagram-integration-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';

@ArgsType()
export class UpdateOneDefinedInstagramIntegrationArgs {

    @Field(() => DefinedInstagramIntegrationUpdateInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateInput)
    data!: DefinedInstagramIntegrationUpdateInput;

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;
}
