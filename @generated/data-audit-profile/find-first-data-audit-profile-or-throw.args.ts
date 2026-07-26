import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';
import { Type } from 'class-transformer';
import { DataAuditProfileOrderByWithRelationInput } from './data-audit-profile-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditProfileScalarFieldEnum } from './data-audit-profile-scalar-field.enum';

@ArgsType()
export class FindFirstDataAuditProfileOrThrowArgs {

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    where?: DataAuditProfileWhereInput;

    @Field(() => [DataAuditProfileOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditProfileOrderByWithRelationInput>;

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DataAuditProfileScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DataAuditProfileScalarFieldEnum>;
}
