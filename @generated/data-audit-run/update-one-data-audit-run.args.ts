import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunUpdateInput } from './data-audit-run-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';

@ArgsType()
export class UpdateOneDataAuditRunArgs {

    @Field(() => DataAuditRunUpdateInput, {nullable:false})
    @Type(() => DataAuditRunUpdateInput)
    data!: DataAuditRunUpdateInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;
}
