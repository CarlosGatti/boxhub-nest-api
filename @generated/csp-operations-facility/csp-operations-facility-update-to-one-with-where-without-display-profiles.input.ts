import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutDisplayProfilesInput } from './csp-operations-facility-update-without-display-profiles.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutDisplayProfilesInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutDisplayProfilesInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutDisplayProfilesInput)
    data!: CspOperationsFacilityUpdateWithoutDisplayProfilesInput;
}
