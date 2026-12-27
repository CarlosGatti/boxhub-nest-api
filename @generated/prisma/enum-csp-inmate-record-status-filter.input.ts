import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from './csp-inmate-record-status.enum';
import { NestedEnumCspInmateRecordStatusFilter } from './nested-enum-csp-inmate-record-status-filter.input';

@InputType()
export class EnumCspInmateRecordStatusFilter {

    @Field(() => CspInmateRecordStatus, {nullable:true})
    equals?: keyof typeof CspInmateRecordStatus;

    @Field(() => [CspInmateRecordStatus], {nullable:true})
    in?: Array<keyof typeof CspInmateRecordStatus>;

    @Field(() => [CspInmateRecordStatus], {nullable:true})
    notIn?: Array<keyof typeof CspInmateRecordStatus>;

    @Field(() => NestedEnumCspInmateRecordStatusFilter, {nullable:true})
    not?: NestedEnumCspInmateRecordStatusFilter;
}
