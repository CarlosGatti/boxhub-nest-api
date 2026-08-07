import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationOrderByWithRelationInput } from './defined-instagram-integration-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramIntegrationScalarFieldEnum } from './defined-instagram-integration-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedInstagramIntegrationOrThrowArgs {

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;

    @Field(() => [DefinedInstagramIntegrationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedInstagramIntegrationOrderByWithRelationInput>;

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedInstagramIntegrationScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedInstagramIntegrationScalarFieldEnum>;
}
