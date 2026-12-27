import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutAuditEventsInput } from './csp-operations-facility-create-without-audit-events.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutAuditEventsInput)
    create!: CspOperationsFacilityCreateWithoutAuditEventsInput;
}
