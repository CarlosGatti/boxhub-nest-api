import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventUpdateWithoutFacilityInput } from './csp-operations-audit-event-update-without-facility.input';

@InputType()
export class CspOperationsAuditEventUpdateWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspOperationsAuditEventUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateWithoutFacilityInput)
    data!: CspOperationsAuditEventUpdateWithoutFacilityInput;
}
