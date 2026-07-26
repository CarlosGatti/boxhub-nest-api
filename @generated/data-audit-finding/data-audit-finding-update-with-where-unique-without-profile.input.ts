import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditFindingUpdateWithoutProfileInput } from './data-audit-finding-update-without-profile.input';

@InputType()
export class DataAuditFindingUpdateWithWhereUniqueWithoutProfileInput {

    @Field(() => DataAuditFindingWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditFindingWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>;

    @Field(() => DataAuditFindingUpdateWithoutProfileInput, {nullable:false})
    @Type(() => DataAuditFindingUpdateWithoutProfileInput)
    data!: DataAuditFindingUpdateWithoutProfileInput;
}
