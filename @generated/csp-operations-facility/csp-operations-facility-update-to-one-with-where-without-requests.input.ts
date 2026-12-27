import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutRequestsInput } from './csp-operations-facility-update-without-requests.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutRequestsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutRequestsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutRequestsInput)
    data!: CspOperationsFacilityUpdateWithoutRequestsInput;
}
