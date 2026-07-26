import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingWhereInput } from './data-audit-finding-where.input';
import { Type } from 'class-transformer';
import { DataAuditFindingOrderByWithRelationInput } from './data-audit-finding-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditFindingScalarFieldEnum } from './data-audit-finding-scalar-field.enum';

@ArgsType()
export class FindFirstDataAuditFindingOrThrowArgs {

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    @Type(() => DataAuditFindingWhereInput)
    where?: DataAuditFindingWhereInput;

    @Field(() => [DataAuditFindingOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditFindingOrderByWithRelationInput>;

    @Field(() => DataAuditFindingWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DataAuditFindingScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DataAuditFindingScalarFieldEnum>;
}
