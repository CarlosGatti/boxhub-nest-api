import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditFindingCreateInput } from './data-audit-finding-create.input';
import { DataAuditFindingUpdateInput } from './data-audit-finding-update.input';

@ArgsType()
export class UpsertOneDataAuditFindingArgs {

    @Field(() => DataAuditFindingWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditFindingWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>;

    @Field(() => DataAuditFindingCreateInput, {nullable:false})
    @Type(() => DataAuditFindingCreateInput)
    create!: DataAuditFindingCreateInput;

    @Field(() => DataAuditFindingUpdateInput, {nullable:false})
    @Type(() => DataAuditFindingUpdateInput)
    update!: DataAuditFindingUpdateInput;
}
