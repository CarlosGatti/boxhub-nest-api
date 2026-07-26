import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditFindingUpdateWithoutAuditRunInput } from './data-audit-finding-update-without-audit-run.input';
import { DataAuditFindingCreateWithoutAuditRunInput } from './data-audit-finding-create-without-audit-run.input';

@InputType()
export class DataAuditFindingUpsertWithWhereUniqueWithoutAuditRunInput {

    @Field(() => DataAuditFindingWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditFindingWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>;

    @Field(() => DataAuditFindingUpdateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditFindingUpdateWithoutAuditRunInput)
    update!: DataAuditFindingUpdateWithoutAuditRunInput;

    @Field(() => DataAuditFindingCreateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditFindingCreateWithoutAuditRunInput)
    create!: DataAuditFindingCreateWithoutAuditRunInput;
}
