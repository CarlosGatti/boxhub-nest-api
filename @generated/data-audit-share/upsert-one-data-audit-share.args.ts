import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditShareCreateInput } from './data-audit-share-create.input';
import { DataAuditShareUpdateInput } from './data-audit-share-update.input';

@ArgsType()
export class UpsertOneDataAuditShareArgs {

    @Field(() => DataAuditShareWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditShareWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>;

    @Field(() => DataAuditShareCreateInput, {nullable:false})
    @Type(() => DataAuditShareCreateInput)
    create!: DataAuditShareCreateInput;

    @Field(() => DataAuditShareUpdateInput, {nullable:false})
    @Type(() => DataAuditShareUpdateInput)
    update!: DataAuditShareUpdateInput;
}
