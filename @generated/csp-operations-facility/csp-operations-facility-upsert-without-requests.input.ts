import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutRequestsInput } from './csp-operations-facility-update-without-requests.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutRequestsInput } from './csp-operations-facility-create-without-requests.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutRequestsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutRequestsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutRequestsInput)
    update!: CspOperationsFacilityUpdateWithoutRequestsInput;

    @Field(() => CspOperationsFacilityCreateWithoutRequestsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutRequestsInput)
    create!: CspOperationsFacilityCreateWithoutRequestsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
