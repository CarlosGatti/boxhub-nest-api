import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotWhereInput } from './data-audit-snapshot-where.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotOrderByWithRelationInput } from './data-audit-snapshot-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditSnapshotScalarFieldEnum } from './data-audit-snapshot-scalar-field.enum';

@ArgsType()
export class FindFirstDataAuditSnapshotOrThrowArgs {

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    @Type(() => DataAuditSnapshotWhereInput)
    where?: DataAuditSnapshotWhereInput;

    @Field(() => [DataAuditSnapshotOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditSnapshotOrderByWithRelationInput>;

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DataAuditSnapshotScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DataAuditSnapshotScalarFieldEnum>;
}
