import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateInput } from './data-audit-profile-create.input';
import { DataAuditProfileUpdateInput } from './data-audit-profile-update.input';

@ArgsType()
export class UpsertOneDataAuditProfileArgs {

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditProfileWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;

    @Field(() => DataAuditProfileCreateInput, {nullable:false})
    @Type(() => DataAuditProfileCreateInput)
    create!: DataAuditProfileCreateInput;

    @Field(() => DataAuditProfileUpdateInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateInput)
    update!: DataAuditProfileUpdateInput;
}
