import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';
import { Type } from 'class-transformer';
import { DataAuditProfileOrderByWithRelationInput } from './data-audit-profile-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditProfileCountAggregateInput } from './data-audit-profile-count-aggregate.input';
import { DataAuditProfileAvgAggregateInput } from './data-audit-profile-avg-aggregate.input';
import { DataAuditProfileSumAggregateInput } from './data-audit-profile-sum-aggregate.input';
import { DataAuditProfileMinAggregateInput } from './data-audit-profile-min-aggregate.input';
import { DataAuditProfileMaxAggregateInput } from './data-audit-profile-max-aggregate.input';

@ArgsType()
export class DataAuditProfileAggregateArgs {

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

    @Field(() => DataAuditProfileCountAggregateInput, {nullable:true})
    _count?: DataAuditProfileCountAggregateInput;

    @Field(() => DataAuditProfileAvgAggregateInput, {nullable:true})
    _avg?: DataAuditProfileAvgAggregateInput;

    @Field(() => DataAuditProfileSumAggregateInput, {nullable:true})
    _sum?: DataAuditProfileSumAggregateInput;

    @Field(() => DataAuditProfileMinAggregateInput, {nullable:true})
    _min?: DataAuditProfileMinAggregateInput;

    @Field(() => DataAuditProfileMaxAggregateInput, {nullable:true})
    _max?: DataAuditProfileMaxAggregateInput;
}
