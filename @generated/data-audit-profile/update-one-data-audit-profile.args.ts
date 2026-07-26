import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileUpdateInput } from './data-audit-profile-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';

@ArgsType()
export class UpdateOneDataAuditProfileArgs {

    @Field(() => DataAuditProfileUpdateInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateInput)
    data!: DataAuditProfileUpdateInput;

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditProfileWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;
}
