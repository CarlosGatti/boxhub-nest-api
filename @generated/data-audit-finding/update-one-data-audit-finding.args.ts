import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingUpdateInput } from './data-audit-finding-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';

@ArgsType()
export class UpdateOneDataAuditFindingArgs {

    @Field(() => DataAuditFindingUpdateInput, {nullable:false})
    @Type(() => DataAuditFindingUpdateInput)
    data!: DataAuditFindingUpdateInput;

    @Field(() => DataAuditFindingWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditFindingWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>;
}
