import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from './csp-inmate-record-status.enum';

@InputType()
export class NestedEnumCspInmateRecordStatusFilter {

    @Field(() => CspInmateRecordStatus, {nullable:true})
    equals?: keyof typeof CspInmateRecordStatus;

    @Field(() => [CspInmateRecordStatus], {nullable:true})
    in?: Array<keyof typeof CspInmateRecordStatus>;

    @Field(() => [CspInmateRecordStatus], {nullable:true})
    notIn?: Array<keyof typeof CspInmateRecordStatus>;

    @Field(() => NestedEnumCspInmateRecordStatusFilter, {nullable:true})
    not?: NestedEnumCspInmateRecordStatusFilter;
}
