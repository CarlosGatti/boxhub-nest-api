import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateInput } from './data-audit-run-create.input';
import { DataAuditRunUpdateInput } from './data-audit-run-update.input';

@ArgsType()
export class UpsertOneDataAuditRunArgs {

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunCreateInput, {nullable:false})
    @Type(() => DataAuditRunCreateInput)
    create!: DataAuditRunCreateInput;

    @Field(() => DataAuditRunUpdateInput, {nullable:false})
    @Type(() => DataAuditRunUpdateInput)
    update!: DataAuditRunUpdateInput;
}
