import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateWhereInput } from './defined-integration-o-auth-state-where.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateOrderByWithRelationInput } from './defined-integration-o-auth-state-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateScalarFieldEnum } from './defined-integration-o-auth-state-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedIntegrationOAuthStateOrThrowArgs {

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereInput)
    where?: DefinedIntegrationOAuthStateWhereInput;

    @Field(() => [DefinedIntegrationOAuthStateOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedIntegrationOAuthStateOrderByWithRelationInput>;

    @Field(() => DefinedIntegrationOAuthStateWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedIntegrationOAuthStateScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedIntegrationOAuthStateScalarFieldEnum>;
}
