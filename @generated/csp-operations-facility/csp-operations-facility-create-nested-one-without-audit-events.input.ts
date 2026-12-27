import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutAuditEventsInput } from './csp-operations-facility-create-without-audit-events.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput } from './csp-operations-facility-create-or-connect-without-audit-events.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutAuditEventsInput {

    @Field(() => CspOperationsFacilityCreateWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutAuditEventsInput)
    create?: CspOperationsFacilityCreateWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutAuditEventsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
